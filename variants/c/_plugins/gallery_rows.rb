# 사진 크기(가로·세로)를 읽어 세로 사진이 한 줄을 혼자 쓰지 않도록 줄을 나눕니다.
module InouGallery
  def self.jpeg_size(path)
    File.open(path, 'rb') do |f|
      return nil unless f.read(2) == "\xFF\xD8".b
      loop do
        b = f.read(1) or return nil
        next unless b == "\xFF".b
        m = f.read(1).ord
        next if m == 0xFF || m == 0xD8 || (0xD0..0xD7).cover?(m)
        len = f.read(2).unpack1('n')
        if [0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF].include?(m)
          f.read(1)
          h, w = f.read(4).unpack('nn')
          return [w, h]
        end
        f.seek(len - 2, IO::SEEK_CUR)
      end
    end
  rescue StandardError
    nil
  end

  def self.ratio(src, source)
    [File.join(Dir.pwd, src), File.join(source, src)].each do |p|
      next unless File.file?(p)
      s = jpeg_size(p)
      return (s[0].to_f / s[1]).round(4) if s && s[1].positive?
    end
    1.5
  end

  def gallery_rows(photos)
    src = @context.registers[:site].source
    items = Array(photos).map { |p| { 'src' => p, 'r' => InouGallery.ratio(p, src) } }
    rows = []
    i = 0
    full_next = true
    while i < items.size
      it = items[i]
      if it['r'] < 1
        group = [it]
        j = i + 1
        while j < items.size && items[j]['r'] < 1 && group.size < 3
          group << items[j]; j += 1
        end
        if group.size < 3 && j < items.size
          group << items[j]; j += 1
        end
        if group.size == 1 && rows.any?
          rows[-1] << it
        else
          rows << group
        end
        i = j
        full_next = true
      else
        nxt = items[i + 1]
        if !full_next && nxt && nxt['r'] >= 1
          rows << [it, nxt]; i += 2; full_next = true
        else
          rows << [it]; i += 1; full_next = false
        end
      end
    end
    rows
  end
end
Liquid::Template.register_filter(InouGallery)
