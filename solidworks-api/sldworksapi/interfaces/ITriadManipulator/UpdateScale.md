---
type: method
interface: ITriadManipulator
member: UpdateScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [ui]
---

# ITriadManipulator.UpdateScale

Sets scale for the triad manipulator's x,y,z axes.

## Signature

```csharp
void UpdateScale(System.Double Scale)
```

## Parameters

- `Scale` (System.Double): Scale

## Remarks

The initial length of an axis is 40 pixels, and the length is unrestricted. Each axis is the same length.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ITriadManipulator.DoNotShow`
