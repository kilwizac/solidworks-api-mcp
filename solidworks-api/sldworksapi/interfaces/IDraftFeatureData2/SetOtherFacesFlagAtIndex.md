---
type: method
interface: IDraftFeatureData2
member: SetOtherFacesFlagAtIndex
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IDraftFeatureData2.SetOtherFacesFlagAtIndex

Sets the Other Face option.

## Signature

```csharp
void SetOtherFacesFlagAtIndex(System.Int16 Index, System.Boolean Flag)
```

## Parameters

- `Index` (System.Int16): Number indicating a segment of the parting line
- `Flag` (System.Boolean):

  True to specify a different draft direction for each segment of the parting line,
  false to not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.GetOtherFacesFlagAtIndex`
