---
type: property
interface: IVersionCompatibilityItem
member: Version
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2026 SP3
categories: [documents]
readonly: true
---

# IVersionCompatibilityItem.Version

Gets the name of the version of SOLIDWORKS to which this incompatibility relates.

## Signature

```csharp
System.String Version {get;}
```

## Remarks

The string returned is the year element of the SOLIDWORKS version name. I.e. "2024" or "2025" or "2026", etc.

## Availability

SOLIDWORKS 2026 SP03, Revision Number 34.3
