---
type: method
interface: IModelDoc2
member: InsertRoutePoint
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertRoutePoint

Adds a route point based on the selected point.

## Signature

```csharp
void InsertRoutePoint()
```

## Remarks

If the selection set is not complete, then the Insert Route Point dialog is displayed.

The route point is the point on the fitting that aligns with the sketch point when the fitting is inserted.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.EditRoute`
- `IAssemblyDoc.GetRouteManager`
- `IAssemblyDoc.IsRouteAssembly`
- `IFeatureManager.InsertConnectionPoint`
