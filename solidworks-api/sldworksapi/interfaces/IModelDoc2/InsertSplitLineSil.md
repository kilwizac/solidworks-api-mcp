---
type: method
interface: IModelDoc2
member: InsertSplitLineSil
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertSplitLineSil

Splits a face by creating split lines along the silhouette of the selected faces.

## Signature

```csharp
void InsertSplitLineSil()
```

## Remarks

The silhouette curves differ based on your orientation. Therefore, this method requires a selection to specify the desired direction.

Valid items to select to specify the direction are:
- reference plane
- planar face
- edge
- axis
- two points

The item selected for direction must be selected using IModelDocExtension::SelectByID2 with a mark value of 2. The faces to split must be selected using IModelDocExtension::SelectByID2 with mark values of 1.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertSplitLineProject`
- `ISplitLineFeatureData`
- `IFeatureManager.InsertSplitLineIntersect`
