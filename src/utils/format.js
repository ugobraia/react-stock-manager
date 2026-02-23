export function formatDate (ms) {
  const date = new Date(ms)

  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()

  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${day}/${month}/${year}, às ${hours}:${minutes}`
}

export function formatPrice (price) {
  return Number(price).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}