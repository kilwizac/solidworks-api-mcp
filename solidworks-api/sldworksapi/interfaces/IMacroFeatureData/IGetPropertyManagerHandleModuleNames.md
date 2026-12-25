---
type: method
interface: IMacroFeatureData
member: IGetPropertyManagerHandleModuleNames
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.IGetPropertyManagerHandleModuleNames

Gets the names of the modules in the macro from the PropertyManager handle for the macro feature.

## Signature

```csharp
void IGetPropertyManagerHandleModuleNames(System.Int32 ModuleCount, out System.String ModuleNames)
```

## Parameters

- `ModuleCount` (System.Int32): Number of modules
- `ModuleNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of module names of size ModuleCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::IGetPropertyManagerHandleModuleCount to determine the size of the array.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetModuleCount`
- `IMacroFeatureData.GetModuleNames`
- `IMacroFeatureData.GetProcedureCount`
- `IMacroFeatureData.GetProcedureNames`
- `IMacroFeatureData.GetPropertyManagerHandleModuleNames`
- `IMacroFeatureData.GetPropertyManagerHandleProcedureCount`
- `IMacroFeatureData.GetPropertyManagerHandleProcedureNames`
- `IMacroFeatureData.IGetModuleNames`
- `IMacroFeatureData.IGetProcedureNames`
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
