---
type: method
interface: ISwAddinAdvancedOptionBroker
member: SetMessageIDs
returns: void
docset: swpublished
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# ISwAddinAdvancedOptionBroker.SetMessageIDs

Sets the specified dismissed messages to display on Tools > Options > System Options > Messages/Errors/Warnings.

## Signature

```csharp
void SetMessageIDs(System.Object IDs)
```

## Parameters

- `IDs` (System.Object): Array of IDs of dismissed messages to display (see Remarks)

## Remarks

By omission, this method effectively removes one or more dismissed messages from the list on Tools > Options > System Options > Messages/Errors/Warnings.

Before calling this method use ISwAddinAdvancedOptionBroker::GetMessageIDs to obtain the IDs of the current list of dismissed messages.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
