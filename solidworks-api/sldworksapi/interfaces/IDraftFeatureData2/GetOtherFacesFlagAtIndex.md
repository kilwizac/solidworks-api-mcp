---
type: method
interface: IDraftFeatureData2
member: GetOtherFacesFlagAtIndex
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IDraftFeatureData2.GetOtherFacesFlagAtIndex

Gets the value of the Other Face option at the specified index.

## Signature

```csharp
System.Boolean GetOtherFacesFlagAtIndex(System.Int16 Index)
```

## Parameters

- `Index` (System.Int16): Number indicating a segment of the parting line

## Return Value

True to specify a different draft direction for each segment of the parting line, false to not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.SetOtherFacesFlagAtIndex`
