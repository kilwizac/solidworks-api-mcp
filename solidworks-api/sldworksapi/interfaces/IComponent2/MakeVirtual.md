---
type: method
interface: IComponent2
member: MakeVirtual
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2013 SP0
categories: [assemblies]
---

# IComponent2.MakeVirtual

Obsolete. by Superseded by IComponent2::MakeVirtual2.

## Signature

```csharp
System.Boolean MakeVirtual()
```

## Return Value

True if this component is saved in an assembly, false if not

## Remarks

This method breaks the link to the external component file. Existing references are ignored, and the component is renamed.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0
