---
type: method
interface: ISheet
member: SetZoneMargin
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [drawings]
---

# ISheet.SetZoneMargin

Sets the specified zone margin.

## Signature

```csharp
System.Boolean SetZoneMargin(System.Int32 ZoneMarginType, System.Double MarginValue)
```

## Parameters

- `ZoneMarginType` (System.Int32): Margin type as defined in swZoneMargin_e
- `MarginValue` (System.Double): Margin

## Return Value

True if zone margin successfully set, false if not

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
