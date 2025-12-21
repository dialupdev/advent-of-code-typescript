default:
	@just --list

run year day:
	@node --experimental-transform-types --disable-warning=ExperimentalWarning \
	--import ./setup.ts ./{{year}}/src/{{day}}.ts

test year day="all":
	@node --experimental-transform-types --disable-warning=ExperimentalWarning \
	--import ./setup.ts --test ./{{year}}/src/{{ if day != "all" { (day + ".ts") } else { "*" } }}
