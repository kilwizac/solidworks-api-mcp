---
type: method
interface: IMateControllerFeatureData
member: DeletePosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IMateControllerFeatureData.DeletePosition

Deletes the specified mate position from this mate controller.

## Signature

```csharp
System.Boolean DeletePosition(System.String PositionName)
```

## Parameters

- `PositionName` (System.String): Name of mate position to delete

## Return Value

True if mate position successfully deleted, false if not

## Remarks

Before calling this method, use IMateControllerFeatureData::GetPositions to get the existing mate positions.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
