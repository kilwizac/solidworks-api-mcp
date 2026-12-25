---
type: method
interface: IModeler
member: CheckInterference
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001 SP0
categories: [documents]
---

# IModeler.CheckInterference

Obsolete. Superseded by IModeler::CheckInterference3.

## Signature

```csharp
System.Boolean CheckInterference(System.Object Body1, System.Object Body2, System.Boolean CoincidentInterference, out System.Object Body1InterferedFaceArray, out System.Object Body2InterferedFaceArray, out System.Object IntersectedBodyArray)
```

## Parameters

- `Body1` (System.Object): First body to check for interference
- `Body2` (System.Object): Second body to check for interference
- `CoincidentInterference` (System.Boolean): True to check for coincident interference, false to not
- `Body1InterferedFaceArray` (System.Object): Array of faces that have interfered from the first body with the second body
- `Body2InterferedFaceArray` (System.Object): Array of faces that have interfered from the second body with the first body
- `IntersectedBodyArray` (System.Object): Array of the interfering bodies

## Return Value

True if successful, false if not

## Remarks

Each body must be transformed in the coordinate space of the top-level assembly so that it is positioned the same with respect to the other bodies as it is in assembly space.

To align the two bodies, apply the transformation from IComponent2::Transform2 using IBody2::ApplyTransform.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Check Interference Using IModeler::CheckInterference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Interference_using_Modeler_CheckInterference_Example_VB.htm)

## See Also

- `IModeler.ICheckInterferenceCount2`
- `IAssemblyDoc.IToolsCheckInterference3`
- `IAssemblyDoc.ToolsCheckInterference2`
