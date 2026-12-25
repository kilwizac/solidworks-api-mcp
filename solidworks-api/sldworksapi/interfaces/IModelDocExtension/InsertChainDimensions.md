---
type: method
interface: IModelDocExtension
member: InsertChainDimensions
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.InsertChainDimensions

Chains dimensions for the specified entities in this drawing or sketch.

## Signature

```csharp
System.Object InsertChainDimensions(System.Object Entities)
```

## Parameters

- `Entities` (System.Object): Array of entities, e.g., edges, vertices, circles, and midpoints with which to chain dimensions (see Remarks)

## Return Value

Array of IDisplayDimensions

## Remarks

The first element in Entities is the starting entity which is used to dimension the second element. The second element is used to dimension the third element, and so on. If Entities is Nothing or null, then pre-selected entities are used to create the chain dimensions.

The array of chain dimensions returned contains one fewer element than the array of Entities.

For more information, see the SOLIDWORKS help > Detailing and Drawings > Drawings > Dimensions in Drawings > Chain Dimensions topic.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

- [Insert Chain Dimensions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Chain_Dimensions_Example_VBNET.htm)
- [Insert Chain Dimensions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Chain_Dimensions_Example_CSharp.htm)
- [Example on the help page of IModelDocExtension.InsertChainDimensions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~InsertChainDimensions.html)
