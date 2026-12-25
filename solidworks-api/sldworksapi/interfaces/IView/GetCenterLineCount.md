---
type: method
interface: IView
member: GetCenterLineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetCenterLineCount

Gets the number of centerlines on this drawing view.

## Signature

```csharp
System.Int32 GetCenterLineCount()
```

## Return Value

Number of centerlines

## Remarks

Call this method before calling IView::IGetCenterLines to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetCenterLines`
