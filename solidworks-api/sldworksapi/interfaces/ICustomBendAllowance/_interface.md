---
type: interface
interface: ICustomBendAllowance
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# ICustomBendAllowance

Allows access to the custom bend allowance of a feature.

## Remarks

In your application, the ICustomBendAllowance::Type must always be set last, after the other properties of this interface have been set. The property last set automically overrides any previously set ICustomBendAllowance::Type.

For example:

```
    cba.Type = swBendAllowanceTypes_e.swBendAllowanceDeduction '***set first, so will not hold***
    '***RESET THE VALUES***
    cba.KFactor = 0.08
    cba.BendDeduction = 0.1
    cba.BendAllowance = 0.11
    cba.BendTableFile = "E:\AAA Projects\sw2025\QA\SP02\Convert To Sheetmetal FUN156195\1-Staal.xls"
    cba.BendCalculationTableFile = "E:\AAA Projects\sw2025\QA\SP02\Convert To Sheetmetal FUN156195\1-Staal.xls"
    cba.Type = swBendAllowanceTypes_e.swBendAllowanceDirect '***set last, so holds****
```

The above code sets the ICustomBendAllowance::Type as swBendAllowanceTypes_e.swBendAllowanceDirect.

Another example:

```
    cba.Type = swBendAllowanceTypes_e.swBendAllowanceDeduction '***set first, so will not hold***
    '***RESET THE VALUES***
    cba.KFactor = 0.08
    cba.BendDeduction = 0.1
    cba.BendAllowance = 0.11
    cba.BendTableFile = "E:\AAA Projects\sw2025\QA\SP02\Convert To Sheetmetal FUN156195\1-Staal.xls"
    cba.BendCalculationTableFile = "E:\AAA Projects\sw2025\QA\SP02\Convert To Sheetmetal FUN156195\1-Staal.xls"
    ‘cba.Type = swBendAllowanceTypes_e.swBendAllowanceDirect '***set last would hold****   BUT COMMENTED OUT
```

The above code sets the ICustomBendAllowance::Type as swBendAllowanceTypes_e.swBendAllowanceBendCalculationTable, because the last property set was BendCalculationTableFile.

The last ICustomBendAllowance property that is set automatically re-sets the type of bend allowance. You can always explicitly specify the ICustomBendAllowance::Type, but you must set it after all other properties of this interface have been set.

## Examples

- [Get All Sheet Metal Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VB.htm)
- [Get All Sheet Metal Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VBNET.htm)
- [Get All Sheet Metal Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_CSharp.htm)

## Accessors

- `IBaseFlangeFeatureData.GetCustomBendAllowance`
- `IBendsFeatureData.GetCustomBendAllowance`
- `IEdgeFlangeFeatureData.GetCustomBendAllowance`
- `IFeatureManager.CreateCustomBendAllowance`
- `IHemFeatureData.GetCustomBendAllowance`
- `IJogFeatureData.GetCustomBendAllowance`
- `IMiterFlangeFeatureData.GetCustomBendAllowance`
- `IOneBendFeatureData.GetCustomBendAllowance`
- `ISheetMetalFeatureData.GetCustomBendAllowance`
- `ISketchedBendFeatureData.GetCustomBendAllowance`
- `ISweptFlangeFeatureData.GetCustomBendAllowance`
