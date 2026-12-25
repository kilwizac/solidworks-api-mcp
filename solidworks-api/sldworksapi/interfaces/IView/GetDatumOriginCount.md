---
type: method
interface: IView
member: GetDatumOriginCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetDatumOriginCount

Gets the number of datum origins on this drawing view.

## Signature

```csharp
System.Int32 GetDatumOriginCount()
```

## Return Value

Number of datum origins

## Remarks

Call this method before calling IView::IGetDatumOrigins to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetDatumOrigins`
