---
type: property
interface: IHelixFeatureData
member: ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IHelixFeatureData.ReverseDirection

Gets or sets whether to make this helix feature extend backward from the point of origin.

## Signature

```csharp
System.Boolean ReverseDirection {get; set;}
```

## Return Value

True to extend backward from the point of origin, false to not

## Remarks

| For... | Reverses direction by... |
|---|---|
| Helixes | Extending the helix backwards from the point of origin |
| Spirals | Creating an inward spiral |

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
