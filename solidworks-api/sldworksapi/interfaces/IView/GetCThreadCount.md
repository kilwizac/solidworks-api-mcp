---
type: method
interface: IView
member: GetCThreadCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetCThreadCount

Gets the number of cosmetic threads in this drawing view.

## Signature

```csharp
System.Int32 GetCThreadCount()
```

## Return Value

Number of cosmetic threads

## Remarks

Call this method before calling IView::IGetCThreads to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetCThreads`
