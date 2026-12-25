---
type: method
interface: IRipFeatureData
member: SetDirection
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# IRipFeatureData.SetDirection

Sets the direction for this rip feature.

## Signature

```csharp
void SetDirection(System.Object Edge, System.Int32 Dir)
```

## Parameters

- `Edge` (System.Object): Rip feature edge
- `Dir` (System.Int32):

  Direction of rip feature:
  - 0 = this direction
  - 1 = other direction
  - 2 = both directions

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IRipFeatureData.GetDirection`
