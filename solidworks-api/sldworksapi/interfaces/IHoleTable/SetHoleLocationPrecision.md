---
type: method
interface: IHoleTable
member: SetHoleLocationPrecision
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
---

# IHoleTable.SetHoleLocationPrecision

Sets the precision to use for location values for this hole table.

## Signature

```csharp
System.Boolean SetHoleLocationPrecision(System.Boolean UseDoc, System.Int32 Precision)
```

## Parameters

- `UseDoc` (System.Boolean):

  True to set the location for this hole table using the document's precision, false
  to not
- `Precision` (System.Int32): Precision to use for location values if UseDoc set to false

## Return Value

True if precision is set, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IHoleTable.GetHoleLocationPrecision`
- `IHoleTable.GetHoleLocationUseDocPrecision`
