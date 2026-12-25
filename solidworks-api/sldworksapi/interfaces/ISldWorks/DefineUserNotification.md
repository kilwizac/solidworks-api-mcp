---
type: method
interface: ISldWorks
member: DefineUserNotification
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, documents, ui]
---

# ISldWorks.DefineUserNotification

Called by a SOLIDWORKS add-in, creates a user notification definition object.

## Signature

```csharp
System.Object DefineUserNotification(System.String UniqueName)
```

## Parameters

- `UniqueName` (System.String): Unique ID of this user notification

## Return Value

IUserNotificationDefinition

## Remarks

It is the add-in's responsibility to ensure that the ID is unique by using, for example, a combination of add-in module name and unique notification identifier:

"MyAddInName+ID_MYNOTIFICATION1"

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the IUserNotificationHandler examples.
