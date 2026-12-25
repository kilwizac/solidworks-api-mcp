---
type: method
interface: IMassProperty2
member: Recalculate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassProperty2.Recalculate

Recalculates the mass properties of the selectied bodies/components.

## Signature

```csharp
System.Boolean Recalculate()
```

## Return Value

True if recalculation is successful, false if not

## Remarks

Call this method after overriding mass properties (center of mass, mass, moments of inertia, principal axes orientation, or principal moments of inertia) or resetting IMassProperty2::IncludeHiddenBodiesOrComponents.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IMassProperty2 examples.
