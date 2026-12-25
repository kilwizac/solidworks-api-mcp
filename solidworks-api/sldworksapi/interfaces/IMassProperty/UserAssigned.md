---
type: property
interface: IMassProperty
member: UserAssigned
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [ui]
readonly: false
---

# IMassProperty.UserAssigned

Gets whether the mass property values are user-defined or calculated for this document, regardless of which model is being edited.

## Signature

```csharp
System.Boolean UserAssigned {get; set;}
```

## Return Value

True if mass property values are user-defined, false if calculated

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IMassProperty.ISetAssignedMassProp`
- `IMassProperty.SetAssignedMassProp`
