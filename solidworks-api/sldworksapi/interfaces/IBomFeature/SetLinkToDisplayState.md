---
type: method
interface: IBomFeature
member: SetLinkToDisplayState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [drawings, features]
---

# IBomFeature.SetLinkToDisplayState

Sets the name of the Display State to which to link this BOM feature.

## Signature

```csharp
System.Int32 SetLinkToDisplayState(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Name of the Display State to link to the BOM

## Return Value

Return code as defined by swLinkBomToDisplayStateError_e

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## See Also

- `IBomFeature.GetLinkToDisplayState`
