---
type: method
interface: IView
member: IGetDisplayData3
returns: DisplayData
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings, ui]
---

# IView.IGetDisplayData3

Gets the the IDisplayData object for this drawing view containing only those model items that are visible in the view.

## Signature

```csharp
DisplayData IGetDisplayData3()
```

## Return Value

IDisplayData object

## Remarks

The data kept with the IDisplayData object is strictly for display purposes and allows you to recreate unintelligent geometry. It does not provide associations or detailed information about the geometry.

This method supersedes the now obsolete IView::IGetDisplayData2 and should be used in its place. The previous version of this method returned model items that were not imported to the drawing view and, therefore, not visible in the drawing view.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IView.GetDisplayData3`
