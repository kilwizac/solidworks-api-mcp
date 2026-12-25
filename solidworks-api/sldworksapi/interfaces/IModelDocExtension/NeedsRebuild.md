---
type: property
interface: IModelDocExtension
member: NeedsRebuild
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2004 SP3
categories: [core, ui]
readonly: true
---

# IModelDocExtension.NeedsRebuild

Obsolete. Superseded by IModelDocExtension::NeedsRebuild2.

## Signature

```csharp
System.Boolean NeedsRebuild {get;}
```

## Return Value

True if document needs to be rebuilt, false if not

## Remarks

Because this now obsoleted property does not recognize frozen features, use IModelDocExtension::NeedsRebuild2, which does.

## Availability

SOLIDWORKS 2004 SP3, Revision Number 12.3
