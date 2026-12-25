---
type: method
interface: IMacroFeatureData
member: IGetProcedureNames
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.IGetProcedureNames

Gets the names of the procedures in the specified module in the macro for the macro feature.

## Signature

```csharp
void IGetProcedureNames(System.String ModuleName, System.Int32 ProcedureCount, out System.String ProcedureNames)
```

## Parameters

- `ModuleName` (System.String): Name of module
- `ProcedureCount` (System.Int32): Number of procedures in ModuleName
- `ProcedureNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of procedure names of size ProcedureCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::GetProcedureCount to determine the size of the array.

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
