---
type: method
interface: IAssemblyDoc
member: CopyWithMates
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CopyWithMates

Obsolete. Superseded by IAssemblyDoc::CopyWithMates2.

## Signature

```csharp
System.Boolean CopyWithMates(System.Object ComponentsToCopy, System.Object Repeat, System.Object NewEnityToMateTo, System.Object Values, System.Object FlipAlignment)
```

## Parameters

- `ComponentsToCopy` (System.Object): Array of components to copy
- `Repeat` (System.Object): Array of boolean values; each value indicates whether to use the existing mate reference for the corresponding component to copy: if true, copies the existing mate reference; if false, uses the corresponding entry in the NewEntityToMateTo array for the new mate reference
- `NewEnityToMateTo` (System.Object): Array of new mate references that map to the Repeat arrays; if an entry in the Repeat array is false, then the corresponding entry in this array is the new entity with which to mate the component to copy
- `Values` (System.Object): Array of distance or angle values for the mate references; specify distance in meters and angle in radians; valid for for distance and angle mates only
- `FlipAlignment` (System.Object): Array of booleans that map to the NewEntityToMateTo array; each value indicates the corresponding mate's alignment; true to flip alignment, false otherwise; valid for distance and angle mates only

## Return Value

True if calling this method succeeded; false if it failed

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Copy Components With Mates to Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Components_With_Mates_To_Assembly_Example_VB.htm)
- [Copy Components With Mates to Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Components_With_Mates_To_Assembly_Example_VBNET.htm)
- [Copy Components With Mates to Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Components_With_Mates_To_Assembly_Example_CSharp.htm)
