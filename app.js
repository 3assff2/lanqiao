const tbody = document.getElementById('files');
for (const resource of window.resources) {
  const row = document.createElement('tr');
  const name = document.createElement('td');
  const title = document.createElement('div');
  title.textContent = resource.title;
  const folder = document.createElement('div');
  folder.className = 'file';
  folder.textContent = '原目录：' + resource.folder;
  name.append(title, folder);
  const size = document.createElement('td');
  size.className = 'size';
  size.textContent = resource.size;
  const action = document.createElement('td');
  const link = document.createElement('a');
  link.href = resource.url;
  link.download = resource.folder + '.zip';
  link.textContent = '下载 ZIP';
  link.setAttribute('aria-label', '下载' + resource.title + '工程');
  action.append(link);
  row.append(name, size, action);
  tbody.append(row);
}
