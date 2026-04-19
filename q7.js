function formatName(firstName, lastName){
    const trimmedFirst = firstName.trim().toLowerCase()
    const trimmedLast = lastName.trim().toUpperCase();

    const formattedFirst = trimmedFirst.charAt(0).toUpperCase() + trimmedFirst.slice(1)
    return `${formattedFirst} , ${trimmedLast}`
};
console.log(formatName(' esther ',' ogbu '))