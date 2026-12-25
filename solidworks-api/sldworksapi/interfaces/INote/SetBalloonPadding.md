---
type: method
interface: INote
member: SetBalloonPadding
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# INote.SetBalloonPadding

Sets the padding for this balloon note.

## Signature

```csharp
System.Boolean SetBalloonPadding(System.Double Padding)
```

## Parameters

- `Padding` (System.Double): Balloon padding

## Return Value

True if padding is successfully set, false if not

## Remarks

This method is valid only if INote::GetBalloonSize is set to swBalloonFit_e.swBF_Tightest.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `INote.GetBalloonPadding`
- `INote.GetBalloonOptions`
