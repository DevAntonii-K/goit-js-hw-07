
const listItems = document.querySelectorAll('li.item');
console.log(`Number of categoris: ${listItems.length}`);


listItems.forEach((el) => {
    const elementHeadingText = el.querySelector('h2').textContent;
    console.log(`Category: ${elementHeadingText}`);
    const nestedListItems = el.querySelectorAll('li');
    console.log(`Elements: ${nestedListItems.length}`);
})
