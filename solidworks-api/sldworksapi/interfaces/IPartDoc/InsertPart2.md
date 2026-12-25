---
type: method
interface: IPartDoc
member: InsertPart2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [core, parts, ui]
---

# IPartDoc.InsertPart2

Obsolete. Superseded by IPartDoc::InsertPart3.

## Signature

```csharp
Feature InsertPart2(System.String FileName, System.Int32 Options)
```

## Parameters

- `FileName` (System.String): Name of part file
- `Options` (System.Int32): Insertion options as defined in swInsertPartOptions_e

## Return Value

Inserted feature

## Remarks

This method inserts the specified part at the origin of this part. To position the inserted part at a different location or orientation or both, use IFeatureManager::InsertMoveCopyBody2.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IDerivedPartFeatureData`
