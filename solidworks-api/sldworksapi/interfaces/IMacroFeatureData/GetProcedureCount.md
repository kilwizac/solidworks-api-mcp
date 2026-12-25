---
type: method
interface: IMacroFeatureData
member: GetProcedureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.GetProcedureCount

Gets the number of procedures in the specified module in the macro for this macro feature.

## Signature

```csharp
System.Int32 GetProcedureCount(System.String ModuleName)
```

## Parameters

- `ModuleName` (System.String): Name of module

## Return Value

Number of procedures in module ModuleName

## Remarks

Call this method before calling IMacroFeatureData::IGetProcedureNames to determine the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetModuleCount`
- `IMacroFeatureData.GetModuleNames`
- `IMacroFeatureData.GetProcedureNames`
- `IMacroFeatureData.GetPropertyManagerHandleModuleCount`
- `IMacroFeatureData.GetPropertyManagerHandleModuleNames`
- `IMacroFeatureData.GetPropertyManagerHandleProcedureCount`
- `IMacroFeatureData.GetPropertyManagerHandleProcedureNames`
- `IMacroFeatureData.IGetModuleNames`
- `IMacroFeatureData.IGetPropertyManagerHandleModuleNames`
- `IMacroFeatureData.IGetPropertyManagerHandleProcedureNames`
- `IMacroFeatureData.ModuleName`
- `IMacroFeatureData.ProcedureName`
- `IMacroFeatureData.PropertyManagerHandleMacroFileName`
- `IMacroFeatureData.PropertyManagerHandleModuleName`
- `IMacroFeatureData.PropertyManagerHandleProcedureName`
- `IMacroFeatureData.SecurityHandleMacroFileName`
- `IMacroFeatureData.SecurityHandleModuleName`
- `IMacroFeatureData.SecurityHandleProcedureName`
- `IMacroFeatureData.MacroFileName`
