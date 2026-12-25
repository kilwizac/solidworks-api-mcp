---
type: method
interface: IMacroFeatureData
member: IGetPropertyManagerHandleProcedureNames
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.IGetPropertyManagerHandleProcedureNames

Gets the names of the procedures in the specified module in the macro from the PropertyManager handle for the macro feature.

## Signature

```csharp
void IGetPropertyManagerHandleProcedureNames(System.String ModuleName, System.Int32 ProcedureCount, out System.String ProcedureNames)
```

## Parameters

- `ModuleName` (System.String): Name of the module
- `ProcedureCount` (System.Int32): Number of procedures in ModuleName
- `ProcedureNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of procedure names of size ProcedureCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetModuleCount`
- `IMacroFeatureData.GetModuleNames`
- `IMacroFeatureData.GetProcedureCount`
- `IMacroFeatureData.GetProcedureNames`
- `IMacroFeatureData.GetPropertyManagerHandleModuleCount`
- `IMacroFeatureData.GetPropertyManagerHandleModuleNames`
- `IMacroFeatureData.GetPropertyManagerHandleProcedureNames`
- `IMacroFeatureData.IGetModuleNames`
- `IMacroFeatureData.IGetProcedureNames`
- `IMacroFeatureData.IGetPropertyManagerHandleModuleNames`
- `IMacroFeatureData.ModuleName`
- `IMacroFeatureData.ProcedureName`
- `IMacroFeatureData.PropertyManagerHandleMacroFileName`
- `IMacroFeatureData.PropertyManagerHandleModuleName`
- `IMacroFeatureData.PropertyManagerHandleProcedureName`
- `IMacroFeatureData.SecurityHandleMacroFileName`
- `IMacroFeatureData.SecurityHandleModuleName`
- `IMacroFeatureData.SecurityHandleProcedureName`
- `IMacroFeatureData.MacroFileName`
