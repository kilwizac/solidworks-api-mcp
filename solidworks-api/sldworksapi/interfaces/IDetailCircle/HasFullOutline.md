---
type: method
interface: IDetailCircle
member: HasFullOutline
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [drawings]
---

# IDetailCircle.HasFullOutline

Gets whether this detail circle has a full outline in the detail view.

## Signature

```csharp
System.Boolean HasFullOutline()
```

## Return Value

True if the detail circle has a full outline in the detail view, false if not

## Remarks

This method is only available when IDetailCircle::NoOutline is false.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDetailCircle.SetFullOutline`
