<script setup>

definePageMeta({
    layout: 'users'
})

/* const users = ref([
    {id:1, name:'john'},
    {id:2, name:'bob'},
    {id:3, name: 'alex'},
]) */

const {data} = await useFetch('https://dummyjson.com/users')

const users = ref(data.value.users)


</script>
<template>

    <Head>
        <Title>All users from website</Title>
        <Meta name="description" content="All usesr"></Meta>
    </Head>

<h1>All users</h1>

<ul class="d-flex flex-wrap list-unstyled gap-3">
    <li v-for="user in users" :key="user.id">
        <UserLink :user="user"></UserLink>
    </li>
</ul>

</template>
