---
type: property
interface: ISpring
member: StartingEndType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [documents]
readonly: false
---

# ISpring.StartingEndType

Gets or sets the starting end type for either an extension spring or a torsion spring.

## Signature

```csharp
System.Int32 StartingEndType {get; set;}
```

## Return Value

Starting end type as defined in swSpringExtensionEndType_e for an extension spring or swSpringTorsionEndType_e for a torsion spring

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `ISpring.StartingEndLength`
- `ISpring.EndingEndLength`
- `ISpring.EndingEndType`
