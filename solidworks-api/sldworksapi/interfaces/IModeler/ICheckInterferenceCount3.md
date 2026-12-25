---
type: method
interface: IModeler
member: ICheckInterferenceCount3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IModeler.ICheckInterferenceCount3

Checks interference among the specified bodies and returns the number of interferences.

## Signature

```csharp
System.Boolean ICheckInterferenceCount3(System.Int32 NumOfTargetBodies, ref Body2 TargetBodies, System.Int32 NumOfToolBodies, ref Body2 ToolBodies, System.Int32 Options, ref System.Int32 NumBody1InterferedFaceArray, ref System.Int32 NumBody2InterferedFaceArray, ref System.Int32 NumIntersectedBodyArray)
```

The help page gives `NumBody1InterferedFaceArray`, `NumBody2InterferedFaceArray` and `NumIntersectedBodyArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `NumOfTargetBodies` (System.Int32): Number of target bodies
- `TargetBodies` (Body2): Array of target bodies
- `NumOfToolBodies` (System.Int32): Number of tool bodies
- `ToolBodies` (Body2): Array of tool bodies
- `Options` (System.Int32): Check interference options as defined by swCheckInterferenceOption_e
- `NumBody1InterferedFaceArray` (System.Int32): Number of faces that interfered from the first body with the second body
- `NumBody2InterferedFaceArray` (System.Int32): Number of faces that interfered from the second body with the first body
- `NumIntersectedBodyArray` (System.Int32): Number of interfering bodies

## Remarks

Call this method before calling IModeler::ICheckInterference3 to get the size of the arrays for that method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IModeler.ICheckInterference3`
- `IModeler.CheckInterference3`
- `IAssemblyDoc.IToolsCheckInterference3`
- `IAssemblyDoc.ToolsCheckInterference2`
