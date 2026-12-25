---
type: method
interface: IDisplayStateSetting
member: GetEntityCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IDisplayStateSetting.GetEntityCount

Gets the number of entities for this display state setting.

## Signature

```csharp
System.Int32 GetEntityCount()
```

## Return Value

Number of entities

## Remarks

Call this method to get the size of the array returned by IDisplayStateSetting::IGetEntities.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IDisplayStateSetting.Entities`
