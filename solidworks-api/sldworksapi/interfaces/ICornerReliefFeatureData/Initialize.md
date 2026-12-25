---
type: method
interface: ICornerReliefFeatureData
member: Initialize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ICornerReliefFeatureData.Initialize

Initializes this corner relief feature to have specified corner relief bend type.

## Signature

```csharp
System.Boolean Initialize(System.Int32 CornerType)
```

## Parameters

- `CornerType` (System.Int32): Corner relief bend type as defined by swCornerReliefBendType_e

## Return Value

True if the corner relief feature is initialized to the specified bend type, false if not

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the ICornerReliefFeatureData examples.

## See Also

- `ICornerReliefFeatureData.CornerType`
