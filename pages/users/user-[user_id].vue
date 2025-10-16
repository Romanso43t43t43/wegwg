<script setup>
const {user_id} = useRoute().params


const {data} = await useFetch(`https://dummyjson.com/users/${user_id}`)

definePageMeta({
    layout: 'users'
})
</script>
<template>

<h1>ID OF USER: {{ user_id }}</h1>
<p>User: {{ data.firstName }} {{ data.lastName }}</p>
<h1>Возраст: {{ data.age }}</h1>
<h1>{{ data.company.name }}</h1>


</template>
