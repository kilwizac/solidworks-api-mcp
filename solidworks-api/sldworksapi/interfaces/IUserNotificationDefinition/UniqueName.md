---
type: property
interface: IUserNotificationDefinition
member: UniqueName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [ui]
readonly: true
---

# IUserNotificationDefinition.UniqueName

Gets the ID of this user notification.

## Signature

```csharp
System.String UniqueName {get;}
```

## Return Value

Unique ID of this user notification

## Remarks

It is the add-in's responsibility to ensure that the ID is unique by using, for example, a combination of add-in module name and unique notification identifier:

"MyAddInName+ID_MYNOTIFICATION1"

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
