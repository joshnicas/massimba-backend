import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BuildingModel = runtime.Types.Result.DefaultSelection<Prisma.$BuildingPayload>;
export type AggregateBuilding = {
    _count: BuildingCountAggregateOutputType | null;
    _avg: BuildingAvgAggregateOutputType | null;
    _sum: BuildingSumAggregateOutputType | null;
    _min: BuildingMinAggregateOutputType | null;
    _max: BuildingMaxAggregateOutputType | null;
};
export type BuildingAvgAggregateOutputType = {
    latitude: number | null;
    longitude: number | null;
    floor: number | null;
};
export type BuildingSumAggregateOutputType = {
    latitude: number | null;
    longitude: number | null;
    floor: number | null;
};
export type BuildingMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    latitude: number | null;
    longitude: number | null;
    image: string | null;
    floor: number | null;
    categoryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BuildingMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    latitude: number | null;
    longitude: number | null;
    image: string | null;
    floor: number | null;
    categoryId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BuildingCountAggregateOutputType = {
    id: number;
    name: number;
    description: number;
    latitude: number;
    longitude: number;
    image: number;
    floor: number;
    categoryId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type BuildingAvgAggregateInputType = {
    latitude?: true;
    longitude?: true;
    floor?: true;
};
export type BuildingSumAggregateInputType = {
    latitude?: true;
    longitude?: true;
    floor?: true;
};
export type BuildingMinAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    latitude?: true;
    longitude?: true;
    image?: true;
    floor?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BuildingMaxAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    latitude?: true;
    longitude?: true;
    image?: true;
    floor?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BuildingCountAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    latitude?: true;
    longitude?: true;
    image?: true;
    floor?: true;
    categoryId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type BuildingAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BuildingWhereInput;
    orderBy?: Prisma.BuildingOrderByWithRelationInput | Prisma.BuildingOrderByWithRelationInput[];
    cursor?: Prisma.BuildingWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BuildingCountAggregateInputType;
    _avg?: BuildingAvgAggregateInputType;
    _sum?: BuildingSumAggregateInputType;
    _min?: BuildingMinAggregateInputType;
    _max?: BuildingMaxAggregateInputType;
};
export type GetBuildingAggregateType<T extends BuildingAggregateArgs> = {
    [P in keyof T & keyof AggregateBuilding]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBuilding[P]> : Prisma.GetScalarType<T[P], AggregateBuilding[P]>;
};
export type BuildingGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BuildingWhereInput;
    orderBy?: Prisma.BuildingOrderByWithAggregationInput | Prisma.BuildingOrderByWithAggregationInput[];
    by: Prisma.BuildingScalarFieldEnum[] | Prisma.BuildingScalarFieldEnum;
    having?: Prisma.BuildingScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BuildingCountAggregateInputType | true;
    _avg?: BuildingAvgAggregateInputType;
    _sum?: BuildingSumAggregateInputType;
    _min?: BuildingMinAggregateInputType;
    _max?: BuildingMaxAggregateInputType;
};
export type BuildingGroupByOutputType = {
    id: string;
    name: string;
    description: string | null;
    latitude: number;
    longitude: number;
    image: string | null;
    floor: number;
    categoryId: string;
    createdAt: Date;
    updatedAt: Date;
    _count: BuildingCountAggregateOutputType | null;
    _avg: BuildingAvgAggregateOutputType | null;
    _sum: BuildingSumAggregateOutputType | null;
    _min: BuildingMinAggregateOutputType | null;
    _max: BuildingMaxAggregateOutputType | null;
};
export type GetBuildingGroupByPayload<T extends BuildingGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BuildingGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BuildingGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BuildingGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BuildingGroupByOutputType[P]>;
}>>;
export type BuildingWhereInput = {
    AND?: Prisma.BuildingWhereInput | Prisma.BuildingWhereInput[];
    OR?: Prisma.BuildingWhereInput[];
    NOT?: Prisma.BuildingWhereInput | Prisma.BuildingWhereInput[];
    id?: Prisma.StringFilter<"Building"> | string;
    name?: Prisma.StringFilter<"Building"> | string;
    description?: Prisma.StringNullableFilter<"Building"> | string | null;
    latitude?: Prisma.FloatFilter<"Building"> | number;
    longitude?: Prisma.FloatFilter<"Building"> | number;
    image?: Prisma.StringNullableFilter<"Building"> | string | null;
    floor?: Prisma.IntFilter<"Building"> | number;
    categoryId?: Prisma.StringFilter<"Building"> | string;
    createdAt?: Prisma.DateTimeFilter<"Building"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Building"> | Date | string;
    category?: Prisma.XOR<Prisma.CategoryScalarRelationFilter, Prisma.CategoryWhereInput>;
};
export type BuildingOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    image?: Prisma.SortOrderInput | Prisma.SortOrder;
    floor?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    category?: Prisma.CategoryOrderByWithRelationInput;
};
export type BuildingWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.BuildingWhereInput | Prisma.BuildingWhereInput[];
    OR?: Prisma.BuildingWhereInput[];
    NOT?: Prisma.BuildingWhereInput | Prisma.BuildingWhereInput[];
    name?: Prisma.StringFilter<"Building"> | string;
    description?: Prisma.StringNullableFilter<"Building"> | string | null;
    latitude?: Prisma.FloatFilter<"Building"> | number;
    longitude?: Prisma.FloatFilter<"Building"> | number;
    image?: Prisma.StringNullableFilter<"Building"> | string | null;
    floor?: Prisma.IntFilter<"Building"> | number;
    categoryId?: Prisma.StringFilter<"Building"> | string;
    createdAt?: Prisma.DateTimeFilter<"Building"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Building"> | Date | string;
    category?: Prisma.XOR<Prisma.CategoryScalarRelationFilter, Prisma.CategoryWhereInput>;
}, "id">;
export type BuildingOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    image?: Prisma.SortOrderInput | Prisma.SortOrder;
    floor?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BuildingCountOrderByAggregateInput;
    _avg?: Prisma.BuildingAvgOrderByAggregateInput;
    _max?: Prisma.BuildingMaxOrderByAggregateInput;
    _min?: Prisma.BuildingMinOrderByAggregateInput;
    _sum?: Prisma.BuildingSumOrderByAggregateInput;
};
export type BuildingScalarWhereWithAggregatesInput = {
    AND?: Prisma.BuildingScalarWhereWithAggregatesInput | Prisma.BuildingScalarWhereWithAggregatesInput[];
    OR?: Prisma.BuildingScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BuildingScalarWhereWithAggregatesInput | Prisma.BuildingScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Building"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Building"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Building"> | string | null;
    latitude?: Prisma.FloatWithAggregatesFilter<"Building"> | number;
    longitude?: Prisma.FloatWithAggregatesFilter<"Building"> | number;
    image?: Prisma.StringNullableWithAggregatesFilter<"Building"> | string | null;
    floor?: Prisma.IntWithAggregatesFilter<"Building"> | number;
    categoryId?: Prisma.StringWithAggregatesFilter<"Building"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Building"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Building"> | Date | string;
};
export type BuildingCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    category: Prisma.CategoryCreateNestedOneWithoutBuildingsInput;
};
export type BuildingUncheckedCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BuildingUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    category?: Prisma.CategoryUpdateOneRequiredWithoutBuildingsNestedInput;
};
export type BuildingUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BuildingCreateManyInput = {
    id?: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    categoryId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BuildingUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BuildingUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    categoryId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BuildingListRelationFilter = {
    every?: Prisma.BuildingWhereInput;
    some?: Prisma.BuildingWhereInput;
    none?: Prisma.BuildingWhereInput;
};
export type BuildingOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BuildingCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    image?: Prisma.SortOrder;
    floor?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BuildingAvgOrderByAggregateInput = {
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    floor?: Prisma.SortOrder;
};
export type BuildingMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    image?: Prisma.SortOrder;
    floor?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BuildingMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    image?: Prisma.SortOrder;
    floor?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BuildingSumOrderByAggregateInput = {
    latitude?: Prisma.SortOrder;
    longitude?: Prisma.SortOrder;
    floor?: Prisma.SortOrder;
};
export type BuildingCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.BuildingCreateWithoutCategoryInput, Prisma.BuildingUncheckedCreateWithoutCategoryInput> | Prisma.BuildingCreateWithoutCategoryInput[] | Prisma.BuildingUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.BuildingCreateOrConnectWithoutCategoryInput | Prisma.BuildingCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.BuildingCreateManyCategoryInputEnvelope;
    connect?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
};
export type BuildingUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.BuildingCreateWithoutCategoryInput, Prisma.BuildingUncheckedCreateWithoutCategoryInput> | Prisma.BuildingCreateWithoutCategoryInput[] | Prisma.BuildingUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.BuildingCreateOrConnectWithoutCategoryInput | Prisma.BuildingCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.BuildingCreateManyCategoryInputEnvelope;
    connect?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
};
export type BuildingUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.BuildingCreateWithoutCategoryInput, Prisma.BuildingUncheckedCreateWithoutCategoryInput> | Prisma.BuildingCreateWithoutCategoryInput[] | Prisma.BuildingUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.BuildingCreateOrConnectWithoutCategoryInput | Prisma.BuildingCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.BuildingUpsertWithWhereUniqueWithoutCategoryInput | Prisma.BuildingUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.BuildingCreateManyCategoryInputEnvelope;
    set?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    disconnect?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    delete?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    connect?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    update?: Prisma.BuildingUpdateWithWhereUniqueWithoutCategoryInput | Prisma.BuildingUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.BuildingUpdateManyWithWhereWithoutCategoryInput | Prisma.BuildingUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.BuildingScalarWhereInput | Prisma.BuildingScalarWhereInput[];
};
export type BuildingUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.BuildingCreateWithoutCategoryInput, Prisma.BuildingUncheckedCreateWithoutCategoryInput> | Prisma.BuildingCreateWithoutCategoryInput[] | Prisma.BuildingUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.BuildingCreateOrConnectWithoutCategoryInput | Prisma.BuildingCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.BuildingUpsertWithWhereUniqueWithoutCategoryInput | Prisma.BuildingUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.BuildingCreateManyCategoryInputEnvelope;
    set?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    disconnect?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    delete?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    connect?: Prisma.BuildingWhereUniqueInput | Prisma.BuildingWhereUniqueInput[];
    update?: Prisma.BuildingUpdateWithWhereUniqueWithoutCategoryInput | Prisma.BuildingUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.BuildingUpdateManyWithWhereWithoutCategoryInput | Prisma.BuildingUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.BuildingScalarWhereInput | Prisma.BuildingScalarWhereInput[];
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type BuildingCreateWithoutCategoryInput = {
    id?: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BuildingUncheckedCreateWithoutCategoryInput = {
    id?: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BuildingCreateOrConnectWithoutCategoryInput = {
    where: Prisma.BuildingWhereUniqueInput;
    create: Prisma.XOR<Prisma.BuildingCreateWithoutCategoryInput, Prisma.BuildingUncheckedCreateWithoutCategoryInput>;
};
export type BuildingCreateManyCategoryInputEnvelope = {
    data: Prisma.BuildingCreateManyCategoryInput | Prisma.BuildingCreateManyCategoryInput[];
    skipDuplicates?: boolean;
};
export type BuildingUpsertWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.BuildingWhereUniqueInput;
    update: Prisma.XOR<Prisma.BuildingUpdateWithoutCategoryInput, Prisma.BuildingUncheckedUpdateWithoutCategoryInput>;
    create: Prisma.XOR<Prisma.BuildingCreateWithoutCategoryInput, Prisma.BuildingUncheckedCreateWithoutCategoryInput>;
};
export type BuildingUpdateWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.BuildingWhereUniqueInput;
    data: Prisma.XOR<Prisma.BuildingUpdateWithoutCategoryInput, Prisma.BuildingUncheckedUpdateWithoutCategoryInput>;
};
export type BuildingUpdateManyWithWhereWithoutCategoryInput = {
    where: Prisma.BuildingScalarWhereInput;
    data: Prisma.XOR<Prisma.BuildingUpdateManyMutationInput, Prisma.BuildingUncheckedUpdateManyWithoutCategoryInput>;
};
export type BuildingScalarWhereInput = {
    AND?: Prisma.BuildingScalarWhereInput | Prisma.BuildingScalarWhereInput[];
    OR?: Prisma.BuildingScalarWhereInput[];
    NOT?: Prisma.BuildingScalarWhereInput | Prisma.BuildingScalarWhereInput[];
    id?: Prisma.StringFilter<"Building"> | string;
    name?: Prisma.StringFilter<"Building"> | string;
    description?: Prisma.StringNullableFilter<"Building"> | string | null;
    latitude?: Prisma.FloatFilter<"Building"> | number;
    longitude?: Prisma.FloatFilter<"Building"> | number;
    image?: Prisma.StringNullableFilter<"Building"> | string | null;
    floor?: Prisma.IntFilter<"Building"> | number;
    categoryId?: Prisma.StringFilter<"Building"> | string;
    createdAt?: Prisma.DateTimeFilter<"Building"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Building"> | Date | string;
};
export type BuildingCreateManyCategoryInput = {
    id?: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BuildingUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BuildingUncheckedUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BuildingUncheckedUpdateManyWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    latitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    longitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    floor?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BuildingSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    image?: boolean;
    floor?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["building"]>;
export type BuildingSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    image?: boolean;
    floor?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["building"]>;
export type BuildingSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    image?: boolean;
    floor?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["building"]>;
export type BuildingSelectScalar = {
    id?: boolean;
    name?: boolean;
    description?: boolean;
    latitude?: boolean;
    longitude?: boolean;
    image?: boolean;
    floor?: boolean;
    categoryId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type BuildingOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "description" | "latitude" | "longitude" | "image" | "floor" | "categoryId" | "createdAt" | "updatedAt", ExtArgs["result"]["building"]>;
export type BuildingInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
};
export type BuildingIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
};
export type BuildingIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    category?: boolean | Prisma.CategoryDefaultArgs<ExtArgs>;
};
export type $BuildingPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Building";
    objects: {
        category: Prisma.$CategoryPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        description: string | null;
        latitude: number;
        longitude: number;
        image: string | null;
        floor: number;
        categoryId: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["building"]>;
    composites: {};
};
export type BuildingGetPayload<S extends boolean | null | undefined | BuildingDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BuildingPayload, S>;
export type BuildingCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BuildingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BuildingCountAggregateInputType | true;
};
export interface BuildingDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Building'];
        meta: {
            name: 'Building';
        };
    };
    findUnique<T extends BuildingFindUniqueArgs>(args: Prisma.SelectSubset<T, BuildingFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BuildingFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BuildingFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BuildingFindFirstArgs>(args?: Prisma.SelectSubset<T, BuildingFindFirstArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BuildingFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BuildingFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BuildingFindManyArgs>(args?: Prisma.SelectSubset<T, BuildingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BuildingCreateArgs>(args: Prisma.SelectSubset<T, BuildingCreateArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BuildingCreateManyArgs>(args?: Prisma.SelectSubset<T, BuildingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BuildingCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BuildingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BuildingDeleteArgs>(args: Prisma.SelectSubset<T, BuildingDeleteArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BuildingUpdateArgs>(args: Prisma.SelectSubset<T, BuildingUpdateArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BuildingDeleteManyArgs>(args?: Prisma.SelectSubset<T, BuildingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BuildingUpdateManyArgs>(args: Prisma.SelectSubset<T, BuildingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BuildingUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BuildingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BuildingUpsertArgs>(args: Prisma.SelectSubset<T, BuildingUpsertArgs<ExtArgs>>): Prisma.Prisma__BuildingClient<runtime.Types.Result.GetResult<Prisma.$BuildingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BuildingCountArgs>(args?: Prisma.Subset<T, BuildingCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BuildingCountAggregateOutputType> : number>;
    aggregate<T extends BuildingAggregateArgs>(args: Prisma.Subset<T, BuildingAggregateArgs>): Prisma.PrismaPromise<GetBuildingAggregateType<T>>;
    groupBy<T extends BuildingGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BuildingGroupByArgs['orderBy'];
    } : {
        orderBy?: BuildingGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BuildingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBuildingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BuildingFieldRefs;
}
export interface Prisma__BuildingClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    category<T extends Prisma.CategoryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CategoryDefaultArgs<ExtArgs>>): Prisma.Prisma__CategoryClient<runtime.Types.Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BuildingFieldRefs {
    readonly id: Prisma.FieldRef<"Building", 'String'>;
    readonly name: Prisma.FieldRef<"Building", 'String'>;
    readonly description: Prisma.FieldRef<"Building", 'String'>;
    readonly latitude: Prisma.FieldRef<"Building", 'Float'>;
    readonly longitude: Prisma.FieldRef<"Building", 'Float'>;
    readonly image: Prisma.FieldRef<"Building", 'String'>;
    readonly floor: Prisma.FieldRef<"Building", 'Int'>;
    readonly categoryId: Prisma.FieldRef<"Building", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Building", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Building", 'DateTime'>;
}
export type BuildingFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where: Prisma.BuildingWhereUniqueInput;
};
export type BuildingFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where: Prisma.BuildingWhereUniqueInput;
};
export type BuildingFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where?: Prisma.BuildingWhereInput;
    orderBy?: Prisma.BuildingOrderByWithRelationInput | Prisma.BuildingOrderByWithRelationInput[];
    cursor?: Prisma.BuildingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BuildingScalarFieldEnum | Prisma.BuildingScalarFieldEnum[];
};
export type BuildingFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where?: Prisma.BuildingWhereInput;
    orderBy?: Prisma.BuildingOrderByWithRelationInput | Prisma.BuildingOrderByWithRelationInput[];
    cursor?: Prisma.BuildingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BuildingScalarFieldEnum | Prisma.BuildingScalarFieldEnum[];
};
export type BuildingFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where?: Prisma.BuildingWhereInput;
    orderBy?: Prisma.BuildingOrderByWithRelationInput | Prisma.BuildingOrderByWithRelationInput[];
    cursor?: Prisma.BuildingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BuildingScalarFieldEnum | Prisma.BuildingScalarFieldEnum[];
};
export type BuildingCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BuildingCreateInput, Prisma.BuildingUncheckedCreateInput>;
};
export type BuildingCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BuildingCreateManyInput | Prisma.BuildingCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BuildingCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    data: Prisma.BuildingCreateManyInput | Prisma.BuildingCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BuildingIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BuildingUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BuildingUpdateInput, Prisma.BuildingUncheckedUpdateInput>;
    where: Prisma.BuildingWhereUniqueInput;
};
export type BuildingUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BuildingUpdateManyMutationInput, Prisma.BuildingUncheckedUpdateManyInput>;
    where?: Prisma.BuildingWhereInput;
    limit?: number;
};
export type BuildingUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BuildingUpdateManyMutationInput, Prisma.BuildingUncheckedUpdateManyInput>;
    where?: Prisma.BuildingWhereInput;
    limit?: number;
    include?: Prisma.BuildingIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BuildingUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where: Prisma.BuildingWhereUniqueInput;
    create: Prisma.XOR<Prisma.BuildingCreateInput, Prisma.BuildingUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BuildingUpdateInput, Prisma.BuildingUncheckedUpdateInput>;
};
export type BuildingDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
    where: Prisma.BuildingWhereUniqueInput;
};
export type BuildingDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BuildingWhereInput;
    limit?: number;
};
export type BuildingDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BuildingSelect<ExtArgs> | null;
    omit?: Prisma.BuildingOmit<ExtArgs> | null;
    include?: Prisma.BuildingInclude<ExtArgs> | null;
};
