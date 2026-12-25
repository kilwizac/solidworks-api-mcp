---
type: method
interface: IModelDoc2
member: InsertSplitLineProject
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertSplitLineProject

Splits a face by projecting sketch lines onto the face.

## Signature

```csharp
void InsertSplitLineProject(System.Boolean IsDirectional, System.Boolean FlipDir)
```

## Parameters

- `IsDirectional` (System.Boolean):

  Whether to project in one direction:
  - 0 projects in both directions
  - 1 projects in one direction
- `FlipDir` (System.Boolean):

  Whether to project along the normal to the sketch plane; valid only when isDirectional = 1:
  - 0 projects in a direction opposite to the normal of the sketch plane
  - 1 projects along the normal of the sketch plane

## Remarks

- The sketch to project must be selected using IModelDocExtension::SelectByID2 with a mark value of 4.
- The faces to split must be selected using IModelDocExtension::SelectByID2 with mark values of 1.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Projection Split Line Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Projection_Split_Line_Example_VB.htm)
- [Create Projection Split Line Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Projection_Split_Line_Example_VBNET.htm)
- [Create Projection Split Line Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Projection_Split_Line_Example_CSharp.htm)

## See Also

- `IModelDoc2.InsertSplitLineSil`
- `ISplitLineFeatureData`
- `IFeatureManager.InsertSplitLineIntersect`
