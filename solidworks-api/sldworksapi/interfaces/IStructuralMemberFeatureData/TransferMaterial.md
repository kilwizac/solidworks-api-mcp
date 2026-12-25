---
type: property
interface: IStructuralMemberFeatureData
member: TransferMaterial
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IStructuralMemberFeatureData.TransferMaterial

Gets or sets whether to transfer the material properties of a library profile for this structural member.

## Signature

```csharp
System.Boolean TransferMaterial {get; set;}
```

## Return Value

True to transfer the material properties of a library profile, false to not

## Remarks

You can transfer material properties of a library profile:
- when you use it as a structural member.
- that has a configuration-specific material.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Structural Weldments Using Custom Weldment Profile (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_CSharp.htm)
- [Insert Structural Weldments Using Custom Weldment Profile (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_VBNET.htm)
- [Insert Structural Weldments Using Custom Weldment Profile (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Structural_Weldments_Using_Custom_Weldment_Profile_Example_VB.htm)

## See Also

- `IStructuralMemberFeatureData.ConfigurationName`
