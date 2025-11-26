import {
    VStack,
    Input,
    Select,
    Portal,
    createListCollection,
    Button,
    Stack,
    Text,
    Fieldset,
    StackSeparator,
    SimpleGrid,
    Table, 
} from "@chakra-ui/react";
import { Chart, useChart } from "@chakra-ui/charts"
import { Cell, Pie, PieChart } from "recharts";



import { useState } from "react";




const Task = () => {

    const [age, setAge] = useState();
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [gender, setGenders] = useState([])
    const [result, setResult] = useState(null);
    const [submitresult, setSubmitRestult] = useState(" ");
    const [category, setCategory] = useState({ "label": "", "detail": "" });
    const [input, setInput] = useState("");
    const [lastnameinput, setLastNameInput] = useState("");
    const [userHeight, setUserHeight] = useState("");
    const [userWeight, setUserWeight] = useState("");




    const [names, setNames] = useState([{
        "id": 1,
        "firstName": "Ozge",
        "lastName": "Donmez",
        "age": "32",
        "weight": "55",
        "height": "170",
        "bmi": ""
    },
    {
        "id": 2,
        "firstName": "Firat",
        "lastName": "Donmez",
        "weight": "86",
        "height": "190",
        "age": "32",
        "bmi": ""

    },
    {
        "id": 3,
        "firstName": "Funda",
        "lastName": "Ozersahin",
        "weight": "65",
        "height": "163",
        "age": "32",
        "bmi": ""
    },
    {
        "id": 4,
        "firstName": "Cagdas",
        "lastName": "Ozersahin",
        "weight": "85",
        "height": "180",
        "age": "42",
        "bmi": ""
    },
    {
        "id": 5,
        "firstName": "Tutku",
        "lastName": "Zoe",
        "weight": "30",
        "height": "140",
        "age": "15",
        "bmi": ""
    },
    {
        "id": 6,
        "firstName": "Hazime",
        "lastName": "Donmez",
        "weight": "65",
        "height": "154",
        "age": "55",
        "bmi": ""
    },
    ]);


    const calculateBMI = (weight, height) => {
        const w = parseFloat(weight);
        const h = parseFloat(height);
        const bmi = ((w / (h * h)) * 10000).toFixed(1);


        return bmi;
    }

    const submitCalculateBMI = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height);
        const bmi = ((w / (h * h)) * 10000).toFixed(1);

        setSubmitRestult(bmi);
        getBMICategory();

    }

    const genderList = createListCollection({
        items: [
            { label: "Female", value: "female" },
            { label: "Male", value: "male" }
        ]
    })

    const getBMICategory = () => {
        if (result < 18.5) {
            setCategory({
                "label": "Underweight",
                "detail": "Your BMI is below the healthy range"
            })
        } else if (result >= 18.5 && result < 25) {
            setCategory({
                "label": "Normal Weight",
                "detail": "Your BMI is in the healthy range"
            })
        } else if (result >= 25 && result < 30) {
            setCategory({
                "label": "Overweight",
                "detail": "Your BMI is above the healthy range"
            })
        } else {
            setCategory({
                "label": "Obese",
                "detail": "Your BMI is well above the healthy range"
            })
        }
    }

    const deleteItem = (id) => {
        setNames(names.filter((n) => n.id !== id));
    }



    return (
        <Fieldset.Root>
            <VStack p={32} >
                <SimpleGrid columns={2}>
                    <Stack gap={4} alignItems="flex-start" separator={<StackSeparator />} marginRight="40" >
                        <Fieldset.Legend>Body Mass Index</Fieldset.Legend>
                        <Input placeholder="Enter Your Age"></Input>
                        <Input placeholder="Height(cm)" onChange={(e) => setHeight(e.target.value)}></Input>
                        <Input placeholder="Weight(kg)" onChange={(e) => setWeight(e.target.value)}></Input>
                        <Select.Root
                            collection={genderList}
                            width="320px"
                            value={gender}
                            onValueChange={(e) => setGenders(e.value)}
                        >
                            <Select.HiddenSelect />
                            <Select.Control>
                                <Select.Trigger>
                                    <Select.ValueText placeholder="Select Gender" />
                                </Select.Trigger>
                                <Select.IndicatorGroup>
                                    <Select.Indicator />
                                </Select.IndicatorGroup>
                            </Select.Control>
                            <Portal>
                                <Select.Positioner>
                                    <Select.Content>
                                        {genderList.items.map((genders) => (
                                            <Select.Item item={genders} key={genders.value}>
                                                {genders.label}
                                                <Select.ItemIndicator />
                                            </Select.Item>
                                        ))}
                                    </Select.Content>
                                </Select.Positioner>
                            </Portal>
                        </Select.Root>
                        <Button onClick={submitCalculateBMI}>Submit</Button>
                    </Stack>
                    <Stack alignItems="flex" gap={4} separator={<StackSeparator />} marginLeft="40">
                        <Fieldset.Legend>Your BMI Results</Fieldset.Legend>
                        <Text> Your Result is : {submitresult}</Text>
                        <Text>{category.label}</Text>
                        <Chart.Root boxSize="200px" mx="auto">
                            <PieChart>
                                <Pie>
                                    <Cell> {submitresult} </Cell>                
                                </Pie>
                            </PieChart>
                        </Chart.Root>
                    </Stack>
                </SimpleGrid>
                <Stack p={20}>
                    <Table.Root showColumnBorder variant="outline">
                        <Table.Header>
                            <Table.Row>
                                <Table.ColumnHeader>User ID</Table.ColumnHeader>
                                <Table.ColumnHeader>User First Name</Table.ColumnHeader>
                                <Table.ColumnHeader>User Last Name</Table.ColumnHeader>
                                <Table.ColumnHeader>User Age</Table.ColumnHeader>
                                <Table.ColumnHeader>User Weight</Table.ColumnHeader>
                                <Table.ColumnHeader>User Height</Table.ColumnHeader>
                                <Table.ColumnHeader>User BMI</Table.ColumnHeader>
                                <Table.ColumnHeader>Delete</Table.ColumnHeader>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            {names.map((name) =>
                                <Table.Row key={name.id}>
                                    <Table.Cell>{name.id}</Table.Cell>
                                    <Table.Cell>{name.firstName}
                                    </Table.Cell>
                                    <Table.Cell>{name.lastName}</Table.Cell>
                                    <Table.Cell>{name.age}</Table.Cell>
                                    <Table.Cell>{name.weight}</Table.Cell>
                                    <Table.Cell>{name.height}</Table.Cell>
                                    <Table.Cell>{name.bmi}</Table.Cell>
                                    <Table.Cell><Button onClick={() => deleteItem(name.id)}>Delete Item</Button></Table.Cell>
                                </Table.Row>)}
                        </Table.Body>
                    </Table.Root>
                    <SimpleGrid columns={4} gap={4}>
                        <Input placeholder="First Name" onChange={(e) => setInput(e.target.value)}></Input>
                        <Input placeholder="Last Name" onChange={(e) => setLastNameInput(e.target.value)}></Input>
                        <Input placeholder="Age" onChange={(e) => setAge(e.target.value)}></Input>
                        <Input placeholder="Weight" onChange={(e) => setUserWeight(e.target.value)}></Input>
                        <Input placeholder="Height" onChange={(e) => setUserHeight(e.target.value)}></Input>
                    </SimpleGrid>

                    <Button onClick={() => setNames([...names, {
                        "firstName": `${input}`,
                        "lastName": `${lastnameinput}`,
                        "age": `${age}`,
                        "weight": `${userWeight}`,
                        "height": `${userHeight}`,
                        "bmi": `${calculateBMI(userWeight, userHeight)}`

                    }])}>Add</Button>

                </Stack>
            </VStack>
        </Fieldset.Root>
    );


};

export default Task;
