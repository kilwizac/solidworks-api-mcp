---
type: method
interface: IView
member: GetMultiJogLeaderCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetMultiJogLeaderCount

Gets the number of multi-jog leaders on this drawing view.

## Signature

```csharp
System.Int32 GetMultiJogLeaderCount()
```

## Return Value

Total number of multi-jog leaders on this drawing view

## Remarks

Call this method before calling IView::IGetMultiJogLeaders to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetMultiJogLeaders`
