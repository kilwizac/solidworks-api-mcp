---
type: method
interface: IModelDoc2
member: GetStandardViewRotation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetStandardViewRotation

Gets the specified view orientation matrix with respect to the Front view.

## Signature

```csharp
System.Object GetStandardViewRotation(System.Int32 ViewId)
```

## Parameters

- `ViewId` (System.Int32): View ID that you want to evaluate as defined in swStandardViews_e

## Return Value

Array describing the view rotation with respect to the Front view; this is an array of 9 doubles

## Remarks

The end-user may have redefined the Front view to be something other than the X-Y plane.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Show Named View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Show_Named_View_Example_VB.htm)

## See Also

- `IModelDoc2.IGetStandardViewRotation`
- `IModelDocExtension.IGetNamedViewRotation`
- `IModelDocExtension.GetNamedViewRotation`
