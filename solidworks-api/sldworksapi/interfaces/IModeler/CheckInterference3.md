---
type: method
interface: IModeler
member: CheckInterference3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IModeler.CheckInterference3

Checks for interferences among the specified bodies in a part.

## Signature

```csharp
System.Boolean CheckInterference3(System.Object TargetBodies, System.Object ToolBodies, System.Int32 Options, ref System.Object Body1InterferedFaceArray, ref System.Object Body2InterferedFaceArray, ref System.Object IntersectedBodyArray)
```

The help page gives `Body1InterferedFaceArray`, `Body2InterferedFaceArray` and `IntersectedBodyArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `TargetBodies` (System.Object): Target bodies
- `ToolBodies` (System.Object): Tool bodies
- `Options` (System.Int32): Check interference options as defined by swCheckInterferenceOption_e
- `Body1InterferedFaceArray` (System.Object): Array of faces that interfered from the first body with the second body
- `Body2InterferedFaceArray` (System.Object): Array of faces that interfered from the second body with the first body
- `IntersectedBodyArray` (System.Object): Array of interfering bodies

## Return Value

True if an interference exists, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Check Interference Among Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Interference_Among_Bodies_Example_VB.htm)

## See Also

- `IModeler.ICheckInterference3`
- `IAssemblyDoc.IToolsCheckInterference3`
- `IAssemblyDoc.ToolsCheckInterference2`
- `IInterferenceDetectionMgr`
- `IModeler.CheckInterferenceBetweenTwoBodies`
