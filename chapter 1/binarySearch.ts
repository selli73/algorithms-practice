
const binarySearch = (list: number[], item: number) => {
    let low = 0;
    let high = list.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);

        const guess = list[mid];

        if (guess === item) {
            return mid;
        } else if (guess > item) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }

    return null;
}

const myList = [1, 3, 5, 6, 7, 8, 9, 10];

const index = binarySearch(myList, 8);

console.log(index);