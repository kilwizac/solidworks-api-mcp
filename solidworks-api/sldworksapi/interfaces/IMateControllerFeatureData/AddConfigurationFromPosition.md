---
type: method
interface: IMateControllerFeatureData
member: AddConfigurationFromPosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IMateControllerFeatureData.AddConfigurationFromPosition

Adds a configuration from the specified mate position.

## Signature

```csharp
System.Boolean AddConfigurationFromPosition(System.String PositionName, System.Boolean IsUpdate)
```

## Parameters

- `PositionName` (System.String): Name of mate position
- `IsUpdate` (System.Boolean): True if an update, false if not

## Return Value

True if configuration successfully added, false if not

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
