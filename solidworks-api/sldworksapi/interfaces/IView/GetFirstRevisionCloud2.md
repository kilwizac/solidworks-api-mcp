---
type: method
interface: IView
member: GetFirstRevisionCloud2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [drawings, ui]
---

# IView.GetFirstRevisionCloud2

Gets the first revision cloud annotation in this view.

## Signature

```csharp
System.Object GetFirstRevisionCloud2()
```

## Return Value

IRevisionCloud

## Remarks

This method obsoletes IView::GetFirstRevisionCloud by supporting inactive sheets.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## See Also

- `IView.GetRevisionCloudCount`
- `IView.GetRevisionClouds`
