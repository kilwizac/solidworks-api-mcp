---
type: property
interface: ISketchBlockInstance
member: Name
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchBlockInstance.Name

Gets or sets the name of this block instance.

## Signature

```csharp
System.String Name {get; set;}
```

## Return Value

Name of this block instance

## Remarks

After setting the name of a block instance, use IFeatureManager::UpdateFeatureTree to see its name in the FeatureManager design tree.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Blocks Data in Any Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Blocks_Data_in_Any_Document_Example_VB.htm)
- [Get Block Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Information_Example_VB.htm)
- [Get Blocks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Blocks_in_Drawing_Example_VB.htm)
