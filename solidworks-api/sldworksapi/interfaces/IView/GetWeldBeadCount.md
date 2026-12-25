---
type: method
interface: IView
member: GetWeldBeadCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetWeldBeadCount

Gets the number of weld beads on this drawing view.

## Signature

```csharp
System.Int32 GetWeldBeadCount()
```

## Return Value

Total number of weld beads on this drawing view

## Remarks

Call this method before calling IView::IGetWeldBeads to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetWeldBeads`
