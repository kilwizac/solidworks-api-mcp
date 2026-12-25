---
type: property
interface: ICommandManager
member: NumberOfGroups
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: true
---

# ICommandManager.NumberOfGroups

Gets the number of CommandGroups.

## Signature

```csharp
System.Int32 NumberOfGroups {get;}
```

## Return Value

Number of CommandGroups

## Remarks

Call this method before calling ICommandManager::IGetGroups to determine the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `ICommandManager.GetGroups`
