const api = "https://fakestoreapi.com/products";

fetch(api)
  .then((respon) => respon.json())
  .then((data) => {
    console.log(data);
    let hasil = "";
    data.forEach((element) => {
      // Hindari error jika title mengandung tanda kutip single (')
      const safeTitle = element.title.replace(/'/g, "\\'");

      hasil += `  
<div class="w-full max-w-sm h-full flex flex-col bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
    <a href="detail.html?id=${element.id}">
        <img class="w-full h-64 object-contain rounded-base mb-6" src="${element.image}" alt="product image" />
    </a>

    <div class="flex flex-col flex-1">
        <div class="flex items-center space-x-3 mb-6">
            <div class="flex items-center space-x-1 rtl:space-x-reverse">
                <svg class="w-5 h-5 text-fg-yellow" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
                <svg class="w-5 h-5 text-fg-yellow" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
                <svg class="w-5 h-5 text-fg-yellow" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
                <svg class="w-5 h-5 text-fg-yellow" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
                <svg class="w-5 h-5 text-fg-yellow" fill="currentColor" viewBox="0 0 24 24"><path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/></svg>
            </div>

            <span class="bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm">
                ${element.rating.rate} out of 5
            </span>
        </div>

        <a href="detail.html?id=${element.id}">
            <h5 class="text-xl text-heading font-semibold tracking-tight line-clamp-2 min-h-[64px]">
                ${element.title}
            </h5>
        </a>

        <div class="flex items-center justify-between mt-auto pt-6">
            <span class="text-3xl font-extrabold text-heading">
                $${element.price}
            </span>

            <button type="button"
                   onclick="addToCart({id: ${element.id}, title: '${safeTitle}', price: ${element.price}, image: '${element.image}'})"
                   class="inline-flex items-center text-white bg-brand hover:bg-brand-strong border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 cursor-pointer">
                <svg class="w-4 h-4 me-1.5" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round"
                        stroke-linejoin="round" stroke-width="2"
                        d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"/>
                        
                </svg>
                Add to cart
            </button>
        </div>
    </div>
</div>
        `;
    });
    document.getElementById("container").innerHTML = hasil;
  });
